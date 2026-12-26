let
    Source = Csv.Document(File.Contents("C:\RetailLab\data\orders.csv"),[Delimiter=",",Columns=17,Encoding=65001,QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source,[PromoteAllScalars=true]),
    Types = Table.TransformColumnTypes(Headers,{{"day", type date},{"year", Int64.Type},{"month", Int64.Type},{"units", Int64.Type},{"gross", Int64.Type},{"discount", Int64.Type},{"revenue", Int64.Type},{"cost", Int64.Type},{"fees", Int64.Type},{"profit", Int64.Type}}, "en-IN")
in
    Types
